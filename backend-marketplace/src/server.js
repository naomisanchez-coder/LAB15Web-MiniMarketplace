require('dotenv').config({ quiet: true });
const app = require('./app');
const sequelize = require('./config/database');
require('./models');
const {tokenSecret}=require('./middlewares/auth');
async function start() {
 try {
  tokenSecret();
  await sequelize.authenticate();
  console.log('Conexión MySQL establecida correctamente.');
  await sequelize.sync();
  const server=app.listen(process.env.PORT || 3001,()=>console.log(`API en puerto ${process.env.PORT || 3001}`));
  for(const signal of ['SIGINT','SIGTERM']) process.on(signal,()=>server.close(async()=>{await sequelize.close();process.exit(0);}));
 } catch(error) { console.error('No se pudo iniciar el backend:', error.name, 'Compruebe la configuración privada de MySQL.'); process.exitCode=1; await sequelize.close(); }
}
start();
