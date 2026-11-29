import { NextRequest,NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getUser } from "@/lib/session";
import { allowedOrigin } from "@/lib/origin";
export async function GET(){const user=await getUser();return NextResponse.json({success:!!user,data:user},{status:user?200:401});}
export async function DELETE(r:NextRequest){if(!allowedOrigin(r))return NextResponse.json({success:false,message:"Origen no autorizado"},{status:403});(await cookies()).delete("session");return NextResponse.json({success:true,message:"Sesión cerrada",data:null});}
