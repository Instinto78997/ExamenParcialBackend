export interface CategoriaDTO {
    id: number;
    nombre: string;
    descripcion: string | null;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface CreateCategoriaDTO {
    nombre: string;
    descripcion?: string;
}

export interface UpdateCategoriaDTO {
    nombre?: string;
    descripcion?: string;
}