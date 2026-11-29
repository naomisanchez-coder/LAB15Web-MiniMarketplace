import Link from "next/link";
export default function NotFound() { return <div className="shell page"><div className="panel"><div className="eyebrow">404</div><h1>Producto no encontrado</h1><p>El producto solicitado no existe.</p><Link href="/" className="button">Volver al catálogo</Link></div></div>; }
