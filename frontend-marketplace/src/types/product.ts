export interface Product { id: number; nombre: string; precio: string | number; descripcion: string | null; createdAt: string; updatedAt: string; CategoryId?:number|null; ImageUrl?:string|null; Category?:Category|null; }
export interface ApiResponse<T> { success: boolean; message: string; data: T; }

export interface Category{id:number;nombre:string;}
