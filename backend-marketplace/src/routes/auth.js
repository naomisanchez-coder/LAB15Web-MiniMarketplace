const router=require('express').Router();const rateLimit=require('express-rate-limit');const c=require('../controllers/auth.controller');const {requireAuth}=require('../middlewares/auth');
const limiter=rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:'draft-7',legacyHeaders:false,message:{success:false,message:'Demasiados intentos. Intenta más tarde.',data:null}});
router.post('/register',limiter,c.register);router.post('/login',limiter,c.login);router.get('/me',requireAuth,c.me);module.exports=router;
