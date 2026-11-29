import Link from "next/link";
import { getUser } from "@/lib/session";
import Logout from "./Logout";
export default async function Navbar(){const user=await getUser();return <header className="site-header"><nav className="nav shell" aria-label="Navegación principal"><Link href="/" className="brand"><span className="brand-mark">N</span>Nexa<span>Market</span></Link><div className="nav-links">{user?<><Link href="/">Inicio</Link><Link href="/#productos">Productos</Link>{user.role==="ADMIN"&&<Link href="/admin" className="nav-admin">Administración ↗</Link>}<span className="muted">Hola, {user.nombre}</span><Logout/></>:<><Link href="/login">Iniciar sesión</Link><Link href="/register" className="nav-admin">Crear cuenta ↗</Link></>}</div></nav></header>;}
