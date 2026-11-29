const jwt=require('jsonwebtoken');
const {User,Role}=require('../models');
const fail=(res,status,message)=>res.status(status).json({success:false,message,data:null});
function tokenSecret(){if(!process.env.JWT_SECRET || process.env.JWT_SECRET.length<32)throw new Error('JWT_SECRET debe contener al menos 32 caracteres.');return process.env.JWT_SECRET;}
async function requireAuth(req,res,next){
 const match=/^Bearer ([^ ]+)$/.exec(req.headers.authorization || '');
 if(!match)return fail(res,401,'Debes iniciar sesión.');
 let payload;try{payload=jwt.verify(match[1],tokenSecret(),{algorithms:['HS256'],issuer:'nexamarket',audience:'nexamarket-web'});}catch{return fail(res,401,'Sesión inválida o vencida.');}
 try{const user=await User.findByPk(payload.sub,{include:[Role]});if(!user)return fail(res,401,'Sesión inválida.');req.user={id:user.id,nombre:user.nombre,email:user.email,role:user.Role.nombre};next();}catch(e){next(e);}
}
function requireRole(...roles){return(req,res,next)=>{if(!req.user)return fail(res,401,'Debes iniciar sesión.');if(!roles.includes(req.user.role))return fail(res,403,'No tienes permisos para esta operación.');next();};}
module.exports={requireAuth,requireRole,tokenSecret};
