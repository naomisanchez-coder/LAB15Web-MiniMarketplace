export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";
export const money = (value: number | string) => new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" }).format(Number(value));
