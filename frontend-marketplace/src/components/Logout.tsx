"use client";
export default function Logout(){return <button className="logout" onClick={async()=>{const r=await fetch("/api/session",{method:"DELETE"});if(r.ok)window.location.assign(new URL("/login",window.location.origin).href);}}>Cerrar sesión</button>;}
