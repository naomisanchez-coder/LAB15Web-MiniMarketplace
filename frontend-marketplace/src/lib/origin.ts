import { NextRequest } from "next/server";
export function allowedOrigin(r:NextRequest){const o=r.headers.get("origin");return !!o&&o===(process.env.APP_URL||r.nextUrl.origin);}
