const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');const crypto=require('node:crypto');
// Clave aleatoria exclusiva del proceso de prueba, no es una credencial real.
process.env.JWT_SECRET=crypto.randomBytes(48).toString('hex');
const jwt=require('jsonwebtoken');const bcrypt=require('bcryptjs');
const app=require('../src/app');const sequelize=require('../src/config/database');
const {requireRole,tokenSecret}=require('../src/middlewares/auth');
let server,base;
before(async()=>{server=app.listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));base=`http://127.0.0.1:${server.address().port}`;});
after(async()=>{await new Promise(r=>server.close(r));await sequelize.close();});
async function request(path,body,authorization){const response=await fetch(base+path,{method:body===undefined?'GET':'POST',headers:{'Content-Type':'application/json',...(authorization?{Authorization:authorization}:{})},body:body===undefined?undefined:JSON.stringify(body)});return{status:response.status,body:await response.json()};}
function sign(options={},secret=process.env.JWT_SECRET){return jwt.sign({},secret,{algorithm:'HS256',subject:'1',issuer:'nexamarket',audience:'nexamarket-web',expiresIn:'2h',...options});}
for(const [name,authorization] of [
 ['token ilegible','Bearer invalid-token'],['esquema incorrecto','Basic abc'],
 ['token vencido',`Bearer ${sign({expiresIn:-1})}`],
 ['firma incorrecta',`Bearer ${sign({},crypto.randomBytes(48).toString('hex'))}`],
 ['issuer incorrecto',`Bearer ${sign({issuer:'other-service'})}`],
 ['audience incorrecta',`Bearer ${sign({audience:'other-client'})}`],
 ['algoritmo HS384',`Bearer ${sign({algorithm:'HS384'})}`]
])test(`${name}: rechaza sesión antes de MySQL`,async()=>{const r=await request('/api/auth/me',undefined,authorization);assert.equal(r.status,401);assert.equal(r.body.success,false);assert.equal(r.body.data,null);});
for(const body of [{},{nombre:' ',email:'test@example.test',password:'test-only-long-password'},{nombre:'Estudiante',email:'invalido',password:'test-only-long-password'},{nombre:'Estudiante',email:'test@example.test',password:'short'},{nombre:'Estudiante',email:'test@example.test',password:'á'.repeat(37)},{nombre:'Estudiante',email:'test@example.test',password:{nested:true}}])test(`registro valida datos antes de MySQL: ${JSON.stringify(body).slice(0,50)}`,async()=>{const r=await request('/api/auth/register',body);assert.equal(r.status,400);assert.equal(r.body.success,false);assert.equal(r.body.data,null);});
for(const body of [{},{email:5,password:'test-only'},{email:'x@example.test',password:5}])test('login rechaza tipos inválidos antes de MySQL',async()=>{const r=await request('/api/auth/login',body);assert.equal(r.status,400);assert.equal(r.body.success,false);});
function roleCheck(user,roles){const result={status:null,data:null,next:false};const res={status(status){result.status=status;return this;},json(data){result.data=data;return this;}};requireRole(...roles)({user},res,()=>{result.next=true;});return result;}
test('CUSTOMER recibe403 para ADMIN',()=>{const r=roleCheck({role:'CUSTOMER'},['ADMIN']);assert.equal(r.status,403);assert.equal(r.next,false);});
test('usuario ausente recibe401 en autorización',()=>{const r=roleCheck(undefined,['ADMIN']);assert.equal(r.status,401);assert.equal(r.next,false);});
test('ADMIN continúa autorización ADMIN',()=>assert.equal(roleCheck({role:'ADMIN'},['ADMIN']).next,true));
test('lectura permite ambos roles',()=>{for(const role of ['CUSTOMER','ADMIN'])assert.equal(roleCheck({role},['CUSTOMER','ADMIN']).next,true);});
test('JWT_SECRET débil se rechaza',()=>{const previous=process.env.JWT_SECRET;process.env.JWT_SECRET='weak';try{assert.throws(()=>tokenSecret(),/32/);}finally{process.env.JWT_SECRET=previous;}});
test('bcrypt con sal coste12 rechaza contraseña incorrecta',async()=>{const password=crypto.randomBytes(20).toString('hex');const hash=await bcrypt.hash(password,12);assert.notEqual(hash,password);assert.equal(bcrypt.getRounds(hash),12);assert.equal(await bcrypt.compare(password,hash),true);assert.equal(await bcrypt.compare(password+'x',hash),false);});
