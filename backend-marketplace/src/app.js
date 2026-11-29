const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const app = express();
app.disable('x-powered-by');
const allowed = (process.env.FRONTEND_URL || 'http://localhost:3000').split(',').map(x=>x.trim());
app.use(cors({ origin(origin, cb) { if(!origin || allowed.includes(origin)) return cb(null,true); const e=new Error('Origen no autorizado.');e.status=403;cb(e); }, credentials: true }));
app.use(express.json({ limit: '100kb' }));
app.get('/', (req,res)=>res.json({ success:true, message:'API Mini Marketplace funcionando.', data:null }));
app.get('/health', async (req,res)=>{try{await sequelize.authenticate();res.json({success:true,message:'Conexión MySQL operativa.',data:{database:'mysql'}});}catch{res.status(503).json({success:false,message:'Base de datos no disponible.',data:null});}});
app.use('/api/products', require('./routes/products'));
app.use((req,res)=>res.status(404).json({success:false,message:'Ruta no encontrada.',data:null}));
app.use((err,req,res,next)=>{
 const status=err.status || (err.name?.startsWith('SequelizeValidation') ? 400 : 500);
 if(status===500) console.error('Error interno:',err.name);
 res.status(status).json({success:false,message:status===500?'Error interno del servidor.':err.message,data:null});
});
module.exports=app;
