export interface Product { id: number; nombre: string; precio: string | number; descripcion: string | null; createdAt: string; updatedAt: string; }
export interface ApiResponse<T> { success: boolean; message: string; data: T; }
