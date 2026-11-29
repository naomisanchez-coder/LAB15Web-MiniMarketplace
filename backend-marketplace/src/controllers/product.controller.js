const Product = require('../models/Product');
const { validId, productData } = require('../middlewares/validation');
const send = (res, status, message, data = null) => res.status(status).json({ success: status < 400, message, data });
exports.getAllProducts = async (req, res, next) => { try { return send(res, 200, 'Productos obtenidos correctamente.', await Product.findAll({ order: [['id','ASC']] })); } catch(e) { next(e); } };
async function find(req, res) {
 if (!validId(req.params.id)) { send(res,400,'ID inválido.'); return null; }
 const product = await Product.findByPk(req.params.id);
 if (!product) send(res,404,'Producto no encontrado.');
 return product;
}
exports.getProductById = async (req,res,next) => { try { const p=await find(req,res); if(p) send(res,200,'Producto obtenido correctamente.',p); } catch(e){next(e);} };
exports.createProduct = async (req,res,next) => {
 let data; try { data=productData(req.body); } catch(e){return send(res,400,e.message);}
 try {send(res,201,'Producto creado correctamente.',await Product.create(data));}catch(e){next(e);}
};
exports.updateProduct = async (req,res,next) => {
 let data; try{data=productData(req.body);}catch(e){return send(res,400,e.message);}
 try{const p=await find(req,res);if(p) send(res,200,'Producto actualizado correctamente.',await p.update(data));}catch(e){next(e);}
};
exports.deleteProduct = async (req,res,next) => {try{const p=await find(req,res);if(p){await p.destroy();send(res,200,'Producto eliminado correctamente.');}}catch(e){next(e);}};
