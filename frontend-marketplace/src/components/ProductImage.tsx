import Image from "next/image";
export default function ProductImage({src,name}:{src?:string|null;name:string}){const safe=src&&(src.startsWith("/products/")||/^https:\/\//.test(src))?src:"/products/accessory.svg";return <div className="product-image"><Image src={safe} alt={name} width={400} height={250} unoptimized loading="eager"/></div>;}
