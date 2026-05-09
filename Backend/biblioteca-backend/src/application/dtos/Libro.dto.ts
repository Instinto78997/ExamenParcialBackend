export interface LibroDTO {
    id: number;
    titulo: string;
    isbn: string;
    anoPublicacion: number;
    editorial: string;
    portadaUrl?: string | null;
    ejemplaresTotal: number;
    ejemplaresDisponibles: number;
    categoriaId: number | null;
    autoresIds?: number[];
    createdAt?: Date;
    updatedAt?: Date;
}

export interface CreateLibroDTO {
    titulo: string;
    isbn: string;
    anoPublicacion: number;
    editorial: string;
    portadaUrl?: string | null;
    ejemplaresTotal?: number;
    categoriaId?: number;
    autoresIds?: number[];
}

export interface UpdateLibroDTO {
    titulo?: string;
    isbn?: string;
    anoPublicacion?: number;
    editorial?: string;
    portadaUrl?: string | null;
    ejemplaresTotal?: number;
    categoriaId?: number;
    autoresIds?: number[];
}
