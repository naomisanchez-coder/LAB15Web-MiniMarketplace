function validId(value) { return /^[1-9]\d*$/.test(String(value)) && Number.isSafeInteger(Number(value)) && Number(value) <= 2147483647; }
function productData(body) {
 const { nombre, precio, descripcion } = body || {};
 if (typeof nombre !== 'string' || !nombre.trim() || nombre.trim().length > 100) throw new Error('El nombre es obligatorio y admite hasta 100 caracteres.');
 if (!['string','number'].includes(typeof precio) || !/^\d+(\.\d{1,2})?$/.test(String(precio)) || !Number.isFinite(Number(precio)) || Number(precio) <= 0 || Number(precio) > 99999999.99) throw new Error('El precio debe ser mayor que cero, con máximo dos decimales y ocho enteros.');
 if (descripcion != null && typeof descripcion !== 'string') throw new Error('La descripción debe ser texto.');
 return { nombre: nombre.trim(), precio: Number(precio).toFixed(2), descripcion: descripcion == null ? null : descripcion.trim() };
}
module.exports = { validId, productData };
