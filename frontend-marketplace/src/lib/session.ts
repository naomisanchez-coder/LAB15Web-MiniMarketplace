import "server-only";
import { cookies } from "next/headers";
import { API_URL } from "./api";
export interface SessionUser { id:number; nombre:string; email:string; role:"ADMIN"|"CUSTOMER"; }
export async function authHeaders():Promise<Record<string,string>>{ const token=(await cookies()).get("session")?.value; return token?{Authorization:`Bearer ${token}`}:{ }; }
export async function getUser():Promise<SessionUser|null>{ try{const res=await fetch(`${API_URL}/auth/me`,{headers:await authHeaders(),cache:"no-store"}); if(!res.ok)return null;const d=await res.json();return d.success?d.data:null;}catch{return null;} }
