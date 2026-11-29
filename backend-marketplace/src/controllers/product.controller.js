const { Product, Category } = require('../models');
const { validId, productData } = require('../middlewares/validation');
const send = (res, status, message, data = null) => res.status(status).json({ success: status < 400, message, data });
exports.getAllProducts = async (req, res, next) => { try { if(req.query.categoryId && !validId(req.query.categoryId)) return send(res,400,'Categoría inválida.');return send(res, 200, 'Productos obtenidos correctamente.', await Product.findAll({ include:[Category], ...(req.query.categoryId ? {where:{CategoryId:req.query.categoryId}}:{}), order: [['id','ASC']] })); } catch(e) { next(e); } };
async function find(req, res) {
 if (!validId(req.params.id)) { send(res,400,'ID inválido.'); return null; }
 const product = await Product.findByPk(req.params.id,{include:[Category]});
 if (!product) send(res,404,'Producto no encontrado.');
 return product;
}
exports.getProductById = async (req,res,next) => { try { const p=await find(req,res); if(p) send(res,200,'Producto obtenido correctamente.',p); } catch(e){next(e);} };
exports.createProduct = async (req,res,next) => {
 let data; try { data=await extendedData(req.body); } catch(e){if(e.name?.startsWith('Sequelize'))return next(e);return send(res,400,e.message);}
 try {send(res,201,'Producto creado correctamente.',await Product.create(data));}catch(e){next(e);}
};
exports.updateProduct = async (req,res,next) => {
 let data; try{data=await extendedData(req.body);}catch(e){if(e.name?.startsWith('Sequelize'))return next(e);return send(res,400,e.message);}
 try{const p=await find(req,res);if(p) send(res,200,'Producto actualizado correctamente.',await p.update(data));}catch(e){next(e);}
};
exports.deleteProduct = async (req,res,next) => {try{const p=await find(req,res);if(p){await p.destroy();send(res,200,'Producto eliminado correctamente.');}}catch(e){next(e);}};

async function extendedData(body){
 const data=productData(body);
 if(body.CategoryId!=null&&body.CategoryId!==''){
  if(!validId(body.CategoryId))throw new Error('Categoría inválida.');
  if(!await Category.findByPk(body.CategoryId))throw new Error('Categoría no encontrada.');
  data.CategoryId=Number(body.CategoryId);
 }else data.CategoryId=null;
 if(body.ImageUrl){
  if(typeof body.ImageUrl!=='string'||body.ImageUrl.length>2048)throw new Error('URL de imagen inválida.');
  const local=/^\/products\/[a-zA-Z0-9_-]+\.(svg|png|jpg|webp)$/.test(body.ImageUrl);
  let remote=false;try{remote=new URL(body.ImageUrl).protocol==='https:';}catch{}
  if(!local&&!remote)throw new Error('Utiliza una imagen local de productos o una URL HTTPS.');
  data.ImageUrl=body.ImageUrl;
 }else data.ImageUrl=null;
 return data;
}
