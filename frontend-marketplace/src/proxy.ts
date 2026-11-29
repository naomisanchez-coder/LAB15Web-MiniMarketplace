import { NextRequest,NextResponse } from "next/server";
import { API_URL } from "@/lib/api";
export async function proxy(r:NextRequest){const token=r.cookies.get("session")?.value;let user=null;if(token){try{const res=await fetch(`${API_URL}/auth/me`,{headers:{Authorization:`Bearer ${token}`},cache:"no-store",signal:AbortSignal.timeout(8000)});if(res.ok){const d=await res.json();if(d.success)user=d.data;}}catch{}}
if(!user){const url=new URL("/login",r.url);url.searchParams.set("next",r.nextUrl.pathname);return NextResponse.redirect(url);}if(r.nextUrl.pathname.startsWith("/admin")&&user.role!=="ADMIN")return NextResponse.redirect(new URL("/?error=forbidden",r.url));return NextResponse.next();}
export const config={matcher:["/","/products/:path*","/admin/:path*"]};
