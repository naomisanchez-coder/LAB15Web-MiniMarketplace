"use client";
import { useRouter } from "next/navigation";
export default function Logout(){const router=useRouter();return <button className="logout" onClick={async()=>{const r=await fetch("/api/session",{method:"DELETE"});if(r.ok){router.push("/login");router.refresh();}}}>Cerrar sesión</button>;}
