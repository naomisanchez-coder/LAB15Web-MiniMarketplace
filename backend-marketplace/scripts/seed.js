const sequelize=require('../src/config/database');
const Product=require('../src/models/Product');
(async()=>{try{await sequelize.authenticate();await sequelize.sync();for(const data of require('./products.json'))await Product.findOrCreate({where:{nombre:data.nombre},defaults:data});console.log('10 productos inicializados sin duplicar.');}catch(e){console.error('Inicialización fallida:',e.name);process.exitCode=1;}finally{await sequelize.close();}})();
