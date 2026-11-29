import { NextRequest,NextResponse } from "next/server";
import { cookies } from "next/headers";
import { API_URL } from "@/lib/api";
import { allowedOrigin } from "@/lib/origin";
async function forward(r:NextRequest,c:{params:Promise<{path:string[]}>}){const {path}=await c.params;const route=path.join("/");
if(!/^(products(?:\/[1-9]\d*)?|categories|auth\/(login|register|me))$/.test(route))return NextResponse.json({success:false,message:"Ruta no encontrada",data:null},{status:404});
if(r.method!=="GET"&&!allowedOrigin(r))return NextResponse.json({success:false,message:"Origen no autorizado",data:null},{status:403});
try{const jar=await cookies();const token=jar.get("session")?.value;const headers:Record<string,string>={"Content-Type":"application/json"};if(token)headers.Authorization=`Bearer ${token}`;const res=await fetch(`${API_URL}/${route}${r.nextUrl.search}`,{method:r.method,headers,body:r.method==="GET"?undefined:await r.text(),cache:"no-store",signal:AbortSignal.timeout(15000)});const data=await res.json();const responseToken=data.data?.token;
if(res.ok&&responseToken&&["auth/login","auth/register"].includes(route)){jar.set("session",responseToken,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:7200});data.data={user:data.data.user};}return NextResponse.json(data,{status:res.status});}catch{return NextResponse.json({success:false,message:"No se pudo conectar con el backend. Intenta nuevamente.",data:null},{status:502});}}
export {forward as GET,forward as POST,forward as PUT,forward as DELETE};
